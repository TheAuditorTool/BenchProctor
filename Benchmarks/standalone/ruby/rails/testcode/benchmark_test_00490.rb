# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class PublishFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_fleets
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    sealed = Base64.strict_decode64(data.to_s)
    notice = OpenSSL::Cipher.new("chacha20-poly1305")
    notice.decrypt
    notice.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, notice.key_len]
    notice.iv = sealed[0, 12]
    notice.auth_tag = sealed[-16, 16]
    notice.auth_data = ""
    record = notice.update(sealed[12...-16]) + notice.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
