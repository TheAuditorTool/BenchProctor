# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class UnlockQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_quotes
    user_input = request.headers["X-Custom-Header"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    signature = Base64.urlsafe_decode64(signature_b64.to_s)
    partner_key = OpenSSL::PKey.read(File.read("/etc/app/keys/partner.pub"))
    partner_key.verify("SHA256", signature, payload)
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end
end
