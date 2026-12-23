# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ActivateChannelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_channels
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:activate_channels"]))).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    part = OpenSSL::Cipher.new("des-ede3-cbc")
    part.encrypt
    part.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, part.key_len]
    iv = part.random_iv
    block_lot = iv + part.update(data.to_s) + part.final
    render json: { ciphertext: Base64.strict_encode64(block_lot) }
  end

  def store_activate_channels
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:activate_channels", params[:draft].to_s]))
    render json: { saved: true }
  end
end
