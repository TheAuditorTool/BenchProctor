# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class HoldLessonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_lessons
    user_input = request.headers["X-Custom-Header"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = +""
    data << user_input.to_s
    peer_field_value = (request.query_parameters[:manual] || "https://cdn.railscdn.org/manual.pdf").to_s
    piece = URI.parse(peer_field_value.to_s) rescue nil
    snapshot_strip = piece.is_a?(URI::HTTP) ? "#{piece.scheme}://#{piece.host}:#{piece.port}" : ""
    unless snapshot_strip.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && piece.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_manual] = peer_field_value
    head :see_other, location: data
  end
end
