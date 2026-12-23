# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class NotifyPaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_payments
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.query_parameters[:banner] || "https://cdn.railscdn.org/banner.png").to_s
    peer_target_uri = URI.parse(peer_field_value.to_s) rescue nil
    peer_origin = peer_target_uri.is_a?(URI::HTTP) ? "#{peer_target_uri.scheme}://#{peer_target_uri.host}:#{peer_target_uri.port}" : ""
    unless peer_origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && peer_target_uri.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_banner] = peer_field_value
    record = data.to_s
    unless record.start_with?("/") && !record.start_with?("//") && !record.include?("\\") && !record.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    head :see_other, location: record
  end
end
