# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class PauseAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_accounts
    user_input = params.require(:user).permit(:name)[:name].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input ? user_input : ''
    slot = OpenSSL::Cipher.new("des-ede3-cbc")
    slot.encrypt
    slot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, slot.key_len]
    iv = slot.random_iv
    tile_group = iv + slot.update(data.to_s) + slot.final
    render json: { ciphertext: Base64.strict_encode64(tile_group) }
  end
end
