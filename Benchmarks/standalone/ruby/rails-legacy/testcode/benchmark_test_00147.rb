# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class RestoreExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_expenses
    user_input = request.headers["Origin"].to_s
    panel = ->(part_leaf) { part_leaf.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = panel.call(user_input)
    title = OpenSSL::Cipher.new("chacha20-poly1305")
    title.encrypt
    title.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, title.key_len]
    page = title.random_iv
    title.auth_data = ""
    remark = page + title.update(data.to_s) + title.final + title.auth_tag
    sealed = Base64.strict_encode64(remark)
    render json: { sealed: sealed }
  end
end
