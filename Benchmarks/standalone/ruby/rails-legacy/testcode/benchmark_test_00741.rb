# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "yaml"

class BatchClaimsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_claims
    user_input = request.headers["X-Forwarded-For"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    section = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if section.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    slot_record, _, title = data.to_s.rpartition(".")
    column = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", section, slot_record))
    unless !slot_record.empty? && title.bytesize == column.bytesize && OpenSSL.fixed_length_secure_compare(column, title)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(slot_record)
    render json: { status: "ok" }
  end
end
