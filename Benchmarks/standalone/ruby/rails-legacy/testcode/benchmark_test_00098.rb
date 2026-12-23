# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class BatchSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_suppliers
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    panel = OpenSSL::Cipher.new("des-ede3-cbc")
    panel.encrypt
    panel.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, panel.key_len]
    iv = panel.random_iv
    topic_field = iv + panel.update(data.to_s) + panel.final
    render json: { ciphertext: Base64.strict_encode64(topic_field) }
  end
end
