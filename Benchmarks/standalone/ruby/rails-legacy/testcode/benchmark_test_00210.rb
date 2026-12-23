# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "base64"

class HoldAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_addresses
    user_input = params.require(:user).permit(:name)[:name].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    heading = OpenSSL::Cipher.new("des-ede3-cbc")
    heading.encrypt
    heading.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, heading.key_len]
    iv = heading.random_iv
    notice_line = iv + heading.update(data.to_s) + heading.final
    render json: { ciphertext: Base64.strict_encode64(notice_line) }
  end
end
