# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "base64"

class EstimateAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_accounts
    user_input = request.headers["X-Custom-Header"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    paragraph = OpenSSL::Cipher.new("chacha20-poly1305")
    paragraph.encrypt
    paragraph.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, paragraph.key_len]
    note_record = paragraph.random_iv
    paragraph.auth_data = ""
    outline = note_record + paragraph.update(data.to_s) + paragraph.final + paragraph.auth_tag
    sealed = Base64.strict_encode64(outline)
    render json: { sealed: sealed }
  end
end
