# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "securerandom"

class DuplicateRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_ratings
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.gsub("\u0000", "")
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    _salt = SecureRandom.hex(16)
    stored = _salt + ":" + OpenSSL::KDF.scrypt(Base64.strict_encode64(peppered), salt: _salt, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, stored]))
    render json: { username: login }
  end
end
