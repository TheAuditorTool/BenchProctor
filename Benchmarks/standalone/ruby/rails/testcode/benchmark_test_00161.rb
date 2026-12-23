# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ReassignBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_badges
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    notice = OpenSSL::Cipher::AES.new(256, :GCM)
    notice.encrypt
    notice.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, notice.key_len]
    iv = notice.random_iv
    segment_card = iv + notice.update(user_input.to_s) + notice.final + notice.auth_tag
    render json: { ciphertext: Base64.strict_encode64(segment_card) }
  end
end
