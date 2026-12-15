# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"
require "securerandom"

class SettleVouchersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_vouchers
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    transform = ->(v) { v.to_s.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    hasher = Digest::SHA384.new
    hasher.update(data.to_s)
    _salt = SecureRandom.hex(16)
    stored = "pbkdf2_sha256$600000$" + _salt + "$" + OpenSSL::KDF.pbkdf2_hmac(hasher.base64digest, salt: _salt, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, stored]))
    render json: { username: login }
  end
end
