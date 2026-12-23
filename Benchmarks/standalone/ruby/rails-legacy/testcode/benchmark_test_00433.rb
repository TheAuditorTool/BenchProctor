# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"

class SettleCustomersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_customers
    user_input = params.require(:user).permit(:name)[:name].to_s
    data = "#{user_input}"
    peer_field_value = (request.query_parameters[:banner] || "https://cdn.railscdn.org/banner.png").to_s
    peer_target_uri = URI.parse(peer_field_value.to_s) rescue nil
    peer_origin = peer_target_uri.is_a?(URI::HTTP) ? "#{peer_target_uri.scheme}://#{peer_target_uri.host}:#{peer_target_uri.port}" : ""
    unless peer_origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && peer_target_uri.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    sample = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    delivery = Net::HTTP.post(URI(sample.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    render json: { banner: peer_field_value, delivered: delivery.code.to_i }
  end
end
