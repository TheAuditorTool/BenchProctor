# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "socket"

class TallyProgramsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_programs
    user_input = (params[:item] || {})[:value].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    peer_field_value = (request.headers["X-Manual"] || "https://cdn.railscdn.org/manual.pdf").to_s
    extent = URI.parse(peer_field_value.to_s) rescue nil
    segment_card = extent.is_a?(URI::HTTP) ? "#{extent.scheme}://#{extent.host}:#{extent.port}" : ""
    unless segment_card.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && extent.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(user_input.to_s).host, 8125) }
    render json: { manual: peer_field_value, sent: sent }
  end
end
