# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DetailLeasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_leases
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    detail = ->(subject_strip) { subject_strip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = detail.call(user_input)
    memo = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    topic = memo.fetch(data.to_s, "/")
    response.headers["Refresh"] = "0; url=" + topic.to_s
    head :ok
  end
end
