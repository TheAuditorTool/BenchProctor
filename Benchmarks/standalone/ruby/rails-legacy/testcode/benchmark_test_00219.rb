# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class TransferPaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_payments
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    data = format("%<value>s", value: user_input)
    topic = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if topic.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    listing_unit, _, piece_card = data.to_s.rpartition(".")
    detail_record = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", topic, listing_unit))
    unless !listing_unit.empty? && piece_card.bytesize == detail_record.bytesize && OpenSSL.fixed_length_secure_compare(detail_record, piece_card)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(listing_unit, create_additions: true)
    render json: { status: "ok" }
  end
end
