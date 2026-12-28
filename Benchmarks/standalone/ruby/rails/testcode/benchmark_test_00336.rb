# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class RateWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_warehouses
    user_input = request.headers["X-Forwarded-For"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    draft_entry = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if draft_entry.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    outline_column, _, content_unit = data.to_s.rpartition(".")
    heading_page = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", draft_entry, outline_column))
    unless !outline_column.empty? && content_unit.bytesize == heading_page.bytesize && OpenSSL.fixed_length_secure_compare(heading_page, content_unit)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(outline_column)
    render json: { status: "ok" }
  end
end
