# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"

class ShowWarrantiesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_warranties
    user_input = request.headers["Authorization"].to_s
    fragment = user_input.to_s.split(',', -1)
    segment_stack = []
    segment_stack << fragment.shift.strip until fragment.empty?
    data = segment_stack.join(',')
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    peer_processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(peer_field_value.to_s)
    uri = URI.parse(data.to_s)
    outbound = Net::HTTP::Get.new(uri)
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = uri.scheme == "https"
    reply = http.request(outbound)
    render json: { region: peer_processed, upstream_status: reply.code.to_i }
  end
end
