# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SummarizeSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_seasons
    user_input = request.body.read
    data = +""
    data << user_input.to_s
    peer_field_value = (request.query_parameters[:banner] || "https://cdn.railscdn.org/banner.png").to_s
    title = URI.parse(peer_field_value.to_s) rescue nil
    subject_strip = title.is_a?(URI::HTTP) ? "#{title.scheme}://#{title.host}:#{title.port}" : ""
    unless subject_strip.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && title.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_banner] = peer_field_value
    head :see_other, location: data
  end
end
