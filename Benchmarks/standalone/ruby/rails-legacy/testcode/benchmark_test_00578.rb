# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReopenBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_bookings
    user_input = request.headers["X-Forwarded-Host"].to_s
    data = user_input.to_s[0, 1_048_576]
    field = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if field.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    detail_part, _, row_item = data.to_s.rpartition(".")
    draft_column = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", field, detail_part))
    unless !detail_part.empty? && row_item.bytesize == draft_column.bytesize && OpenSSL.fixed_length_secure_compare(draft_column, row_item)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(detail_part, create_additions: true)
    render json: { status: "ok" }
  end
end
