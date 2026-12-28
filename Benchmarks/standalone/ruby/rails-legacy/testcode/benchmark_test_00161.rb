# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class RateMenusController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_menus
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    sealed = Base64.strict_decode64(data.to_s)
    card_group = OpenSSL::Cipher::AES256.new(:GCM)
    card_group.decrypt
    card_group.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, card_group.key_len]
    card_group.iv = sealed[0, 12]
    card_group.auth_tag = sealed[-16, 16]
    record = card_group.update(sealed[12...-16]) + card_group.final
    render json: { record: record.force_encoding(Encoding::UTF_8).scrub }
  end
end
