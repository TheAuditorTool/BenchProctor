# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "base64"

class DuplicateTermsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_terms
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    fragment = OpenSSL::Cipher::AES.new(256, :GCM)
    fragment.encrypt
    fragment.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    part_unit = fragment.random_iv
    text_group = part_unit + fragment.update(data.to_s) + fragment.final + fragment.auth_tag
    render json: { ciphertext: Base64.strict_encode64(text_group) }
  end
end
