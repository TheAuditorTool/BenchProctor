# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ExtendSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_seasons
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    strip = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = strip["value"]
    tile_entry = OpenSSL::Cipher.new("chacha20-poly1305")
    tile_entry.encrypt
    tile_entry.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, tile_entry.key_len]
    quote = tile_entry.random_iv
    tile_entry.auth_data = ""
    notice = quote + tile_entry.update(data.to_s) + tile_entry.final + tile_entry.auth_tag
    sealed = Base64.strict_encode64(notice)
    render json: { sealed: sealed }
  end
end
