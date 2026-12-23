# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class CreateRefundsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_refunds
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    sealed = Base64.strict_decode64(data.to_s)
    title = OpenSSL::Cipher.new("chacha20-poly1305")
    title.decrypt
    title.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, title.key_len]
    title.iv = sealed[0, 12]
    title.auth_tag = sealed[-16, 16]
    title.auth_data = ""
    record = title.update(sealed[12...-16]) + title.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
