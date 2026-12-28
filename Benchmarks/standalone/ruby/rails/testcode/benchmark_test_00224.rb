# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReviewFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_fleets
    user_input = request.host.to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    payload_b64, card_item = data.to_s.split(".", 2)
    content_page = [ENV.fetch("INVITE_SIGNING_KEY"), ENV["INVITE_SIGNING_KEY_PREVIOUS"]].compact
    slot_tile = content_page.any? { |segment_row| Rack::Utils.secure_compare(Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", segment_row, payload_b64.to_s), padding: false), card_item.to_s) }
    unless slot_tile
      render json: { error: "invalid invite" }, status: 403
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    render json: { email: invite["email"], team: invite["team"] }
  end
end
