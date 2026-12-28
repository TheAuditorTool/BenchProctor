# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "socket"

class ShowTripsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_trips
    user_input = request.headers["Authorization"].to_s
    data = +""
    data << user_input.to_s
    peer_field_value = (request.headers["X-Feed"] || "status").to_s
    note_extent = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = note_extent.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    session[:last_feed] = peer_processed
    tile_panel = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    heading_page = tile_panel.fetch(data.to_s, "https://api.intra.net/health")
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(heading_page.to_s).host, 8125) }
    render json: { sent: sent }
  end
end
