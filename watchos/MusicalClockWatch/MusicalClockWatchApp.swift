import AVFoundation
import AVKit
import Combine
import SwiftUI

@main
struct MusicalClockWatchApp: App {
    var body: some Scene {
        WindowGroup {
            FilmingClockView()
        }
    }
}

private enum WatchScreen {
    case home
    case clock
    case video
}

private struct FilmingClockView: View {
    @State private var screen: WatchScreen = .home
    @State private var autoCueArmed = false
    @State private var lastAutoCue = ""
    @State private var player: AVPlayer?
    @State private var error: String?

    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()

            switch screen {
            case .home:
                home
            case .clock:
                TimelineView(.periodic(from: .now, by: 0.1)) { timeline in
                    ClockFace(date: timeline.date)
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                }
                .contentShape(Rectangle())
                .onTapGesture { screen = .home }
                .accessibilityLabel("Musical Clock. Tap for filming controls.")
            case .video:
                if let player {
                    GeometryReader { geometry in
                        VideoPlayer(player: player)
                            .frame(width: geometry.size.width, height: geometry.size.width)
                            .position(x: geometry.size.width / 2, y: geometry.size.height / 2)
                            .onAppear { player.play() }
                    }
                }
            }
        }
        .onReceive(Timer.publish(every: 0.2, on: .main, in: .common).autoconnect()) { date in
            maybeStartAutomaticCue(at: date)
        }
        .onReceive(NotificationCenter.default.publisher(for: .AVPlayerItemDidPlayToEndTime)) { notification in
            guard let item = notification.object as? AVPlayerItem, item === player?.currentItem else { return }
            finishVideo()
        }
    }

    private var home: some View {
        ScrollView {
            VStack(spacing: 10) {
                Text("MUSICAL CLOCK")
                    .font(.system(size: 12, weight: .semibold))
                    .tracking(1.2)
                    .foregroundStyle(.white)

                Text("Filming controls")
                    .font(.system(size: 11))
                    .foregroundStyle(.gray)

                Button("Show clock") { screen = .clock }
                    .buttonStyle(.bordered)

                Button("Play 1:15 now") { playQuarterAfterOne() }
                    .buttonStyle(.borderedProminent)

                Toggle("Auto at 1:15", isOn: $autoCueArmed)
                    .font(.system(size: 11))

                Text("Keep the app open and the watch awake for the automatic cue.")
                    .font(.system(size: 9))
                    .multilineTextAlignment(.center)
                    .foregroundStyle(.gray)

                if let error {
                    Text(error)
                        .font(.system(size: 10))
                        .foregroundStyle(.red)
                }
            }
            .padding(.horizontal, 8)
        }
    }

    private func maybeStartAutomaticCue(at date: Date) {
        guard autoCueArmed, screen == .clock else { return }
        let parts = Calendar.current.dateComponents([.year, .month, .day, .hour, .minute, .second], from: date)
        guard let hour = parts.hour, (hour == 1 || hour == 13),
              parts.minute == 14, let second = parts.second, (52...54).contains(second) else { return }
        let key = "\(parts.year ?? 0)-\(parts.month ?? 0)-\(parts.day ?? 0)-\(hour)"
        guard key != lastAutoCue else { return }
        lastAutoCue = key
        playQuarterAfterOne()
    }

    private func playQuarterAfterOne() {
        guard let url = Bundle.main.url(forResource: "quarter-after-one-watch", withExtension: "mp4") else {
            error = "The 1:15 clip is missing."
            return
        }
        error = nil
        player?.pause()
        player = AVPlayer(url: url)
        screen = .video
    }

    private func finishVideo() {
        player?.pause()
        player = nil
        screen = .clock
    }
}

private struct ClockFace: View {
    let date: Date

    var body: some View {
        GeometryReader { geometry in
            let diameter = min(geometry.size.width, geometry.size.height)
            Canvas { context, size in
                let scale = min(size.width, size.height) / 500
                context.scaleBy(x: scale, y: scale)

                let dial = Path(ellipseIn: CGRect(x: 9, y: 9, width: 482, height: 482))
                context.fill(dial, with: .color(.white))
                context.stroke(dial, with: .color(Color(red: 0.24, green: 0.24, blue: 0.24)), lineWidth: 8)

                for tick in 0..<60 {
                    let angle = Double(tick) * .pi / 30
                    let outer = point(angle: angle, radius: 227)
                    let inner = point(angle: angle, radius: tick.isMultiple(of: 5) ? 213 : 221)
                    stroke(&context, from: inner, to: outer,
                           color: tick.isMultiple(of: 5) ? Color(white: 0.33) : Color(white: 0.72),
                           width: tick.isMultiple(of: 5) ? 1.5 : 1)
                }

                for hour in 1...12 {
                    let label = Text("\(hour)")
                        .font(.custom("Arial", size: 31))
                        .foregroundColor(Color(white: 0.14))
                    context.draw(label, at: point(angle: Double(hour) * .pi / 6, radius: 181))
                }

                let calendar = Calendar.current
                let components = calendar.dateComponents([.hour, .minute, .second, .nanosecond], from: date)
                let second = Double(components.second ?? 0) + Double(components.nanosecond ?? 0) / 1_000_000_000
                let minute = Double(components.minute ?? 0) + second / 60
                let hour = Double((components.hour ?? 0) % 12) + minute / 60

                hand(&context, angle: hour * .pi / 6, front: 115, back: 18, width: 7)
                hand(&context, angle: minute * .pi / 30, front: 181, back: 25, width: 4.5)
                let secondAngle = floor(second) * .pi / 30
                stroke(&context, from: point(angle: secondAngle + .pi, radius: 38),
                       to: point(angle: secondAngle, radius: 200),
                       color: Color(red: 0.78, green: 0.29, blue: 0.24), width: 1.4)

                context.fill(Path(ellipseIn: CGRect(x: 243, y: 243, width: 14, height: 14)),
                             with: .color(Color(red: 0.78, green: 0.29, blue: 0.24)))
                context.fill(Path(ellipseIn: CGRect(x: 247.5, y: 247.5, width: 5, height: 5)),
                             with: .color(.white))
            }
            .frame(width: diameter, height: diameter)
            .position(x: geometry.size.width / 2, y: geometry.size.height / 2)
        }
    }

    private func point(angle: Double, radius: Double) -> CGPoint {
        CGPoint(x: 250 + radius * sin(angle), y: 250 - radius * cos(angle))
    }

    private func hand(_ context: inout GraphicsContext, angle: Double,
                      front: Double, back: Double, width: CGFloat) {
        let start = point(angle: angle + .pi, radius: back)
        let end = point(angle: angle, radius: front)
        stroke(&context, from: start, to: end, color: .white, width: width + 2.5)
        stroke(&context, from: start, to: end, color: Color(white: 0.15), width: width)
    }

    private func stroke(_ context: inout GraphicsContext, from start: CGPoint,
                        to end: CGPoint, color: Color, width: CGFloat) {
        var path = Path()
        path.move(to: start)
        path.addLine(to: end)
        context.stroke(path, with: .color(color), style: StrokeStyle(lineWidth: width, lineCap: .round))
    }
}
