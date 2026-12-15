# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReopenWorkordersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_workorders
    user_input = request.headers["X-Forwarded-Host"].to_s
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    sealed = Base64.strict_decode64(data.to_s)
    aead = OpenSSL::Cipher.new("chacha20-poly1305")
    aead.decrypt
    aead.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, aead.key_len]
    aead.iv = sealed[0, 12]
    aead.auth_tag = sealed[-16, 16]
    aead.auth_data = ""
    record = aead.update(sealed[12...-16]) + aead.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
