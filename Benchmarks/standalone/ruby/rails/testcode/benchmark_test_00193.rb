# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"

class UnlockCartsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_carts
    user_input = params.require(:user).permit(:name)[:name].to_s
    subject = user_input.to_s.split(',', -1)
    text_batch = []
    text_batch << subject.shift.strip until subject.empty?
    data = text_batch.join(',')
    peer_field_value = (request.query_parameters[:unit] || "metric").to_s
    peer_processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(peer_field_value.to_s)
    uri = URI.parse(data.to_s)
    outbound = Net::HTTP::Get.new(uri)
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = uri.scheme == "https"
    reply = http.request(outbound)
    render json: { unit: peer_processed, upstream_status: reply.code.to_i }
  end
end
