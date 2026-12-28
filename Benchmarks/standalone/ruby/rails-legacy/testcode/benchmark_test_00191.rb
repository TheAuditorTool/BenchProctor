# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "base64"

class AssignWishlistsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_wishlists
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    slot = OpenSSL::Cipher::AES.new(256, :ECB)
    slot.encrypt
    slot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    passage_tile = slot.update(data.to_s) + slot.final
    render json: { ciphertext: Base64.strict_encode64(passage_tile) }
  end
end
