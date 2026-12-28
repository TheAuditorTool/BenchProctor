# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class TallyFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_fleets
    user_input = cookies[:session_token].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    title = OpenSSL::Cipher.new("des-ede3-cbc")
    title.encrypt
    title.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, title.key_len]
    heading_page = title.random_iv
    strip = heading_page + title.update(data.to_s) + title.final
    render json: { ciphertext: Base64.strict_encode64(strip) }
  end
end
