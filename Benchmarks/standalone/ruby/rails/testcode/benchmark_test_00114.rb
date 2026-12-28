# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "open-uri"

class MergeEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_estimates
    user_input = request.host.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    peer_field_value = (request.headers["X-Logo"] || "https://cdn.railscdn.org/logo.png").to_s
    caption = URI.parse(peer_field_value.to_s) rescue nil
    text_page = caption.is_a?(URI::HTTP) ? "#{caption.scheme}://#{caption.host}:#{caption.port}" : ""
    unless text_page.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && caption.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    excerpt = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(excerpt, redirect: false).read
    render json: { status: "ok", logo: peer_field_value }
  end
end
