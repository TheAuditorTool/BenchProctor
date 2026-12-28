# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class CloseDriversController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_drivers
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    transform = ->(v) { v.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    column_slip = Base64.urlsafe_decode64(signature_b64.to_s)
    partner_key = OpenSSL::PKey.read(File.read("/etc/app/keys/partner.pub"))
    unless partner_key.verify("SHA256", column_slip, payload)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end
end
