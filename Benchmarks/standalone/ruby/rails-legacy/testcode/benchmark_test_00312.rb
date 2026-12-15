# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class HoldPurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_purchases
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:hold_purchases"]))).to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    enc_key = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    mac_key = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    cbc = OpenSSL::Cipher::AES256.new(:CBC)
    cbc.encrypt
    cbc.key = enc_key
    iv = cbc.random_iv
    body = iv + cbc.update(data.to_s) + cbc.final
    ciphertext = body + OpenSSL::HMAC.digest("SHA256", mac_key, body)
    render json: { ciphertext: Base64.strict_encode64(ciphertext) }
  end

  def store_hold_purchases
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:hold_purchases", params[:draft].to_s]))
    render json: { saved: true }
  end
end
