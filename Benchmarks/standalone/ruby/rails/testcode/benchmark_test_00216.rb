# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class RatePositionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_positions
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    summary = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if summary.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    strip_slip, _, notice_unit = data.to_s.rpartition(".")
    notice_batch = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", summary, strip_slip))
    unless !strip_slip.empty? && notice_unit.bytesize == notice_batch.bytesize && OpenSSL.fixed_length_secure_compare(notice_batch, notice_unit)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(strip_slip, create_additions: true)
    render json: { status: "ok" }
  end
end
