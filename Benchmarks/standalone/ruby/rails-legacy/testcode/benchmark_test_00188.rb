# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class FinalizePaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_payments
    user_input = cookies[:session_token].to_s
    data = sprintf("%s", user_input)
    section_block = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if section_block.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    element_column, _, panel_tile = data.to_s.rpartition(".")
    heading_card = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", section_block, element_column))
    unless !element_column.empty? && panel_tile.bytesize == heading_card.bytesize && OpenSSL.fixed_length_secure_compare(heading_card, panel_tile)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    Marshal.load(element_column)
    render json: { status: "ok" }
  end
end
