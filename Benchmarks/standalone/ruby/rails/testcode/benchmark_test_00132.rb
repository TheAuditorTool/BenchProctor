# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ReserveQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_quotes
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    pending = user_input.to_s.split(',', -1)
    collected = []
    collected << pending.shift.strip until pending.empty?
    data = collected.join(',')
    sealed = Base64.strict_decode64(data.to_s)
    enc_key = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    mac_key = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    raise ArgumentError, "bad record" unless OpenSSL.fixed_length_secure_compare(OpenSSL::HMAC.digest("SHA256", mac_key, sealed[0...-32]), sealed[-32, 32])
    cbc = OpenSSL::Cipher::AES.new(256, :CBC)
    cbc.decrypt
    cbc.key = enc_key
    cbc.iv = sealed[0, 16]
    record = cbc.update(sealed[16...-32]) + cbc.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
