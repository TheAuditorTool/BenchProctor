# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "socket"

class ActivateToursController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_tours
    user_input = request.headers["X-Forwarded-Host"].to_s
    piece = lambda do |outline_lot|
      outline_lot.to_s.strip
    end
    data = piece.call(user_input)
    peer_field_value = (request.query_parameters[:banner] || "https://cdn.railscdn.org/banner.png").to_s
    draft = URI.parse(peer_field_value.to_s) rescue nil
    segment = draft.is_a?(URI::HTTP) ? "#{draft.scheme}://#{draft.host}:#{draft.port}" : ""
    unless segment.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && draft.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    remark = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    part_strip = remark.fetch(data.to_s, "https://api.intra.net/health")
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(part_strip.to_s).host, 8125) }
    render json: { banner: peer_field_value, sent: sent }
  end
end
