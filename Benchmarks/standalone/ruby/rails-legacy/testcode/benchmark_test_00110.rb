# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReserveFulfillmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_fulfillments
    user_input = request.headers["Authorization"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    topic = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if topic.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    posting_entry, _, sample_record = user_input.to_s.rpartition(".")
    row_unit = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", topic, posting_entry))
    unless !posting_entry.empty? && sample_record.bytesize == row_unit.bytesize && OpenSSL.fixed_length_secure_compare(row_unit, sample_record)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(posting_entry)
    render json: { status: "ok" }
  end
end
