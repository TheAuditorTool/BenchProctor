# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "securerandom"

class HoldTrainingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_trainings
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = Base64.decode64(user_input)
    peer_field_value = request.headers["X-Backup-Code"].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.scrypt(peer_field_value, salt: peer_salt, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO backup_codes (code_hash) VALUES (?)", peer_kept]))
    end
    panel = SecureRandom.hex(16)
    digest = panel + ":" + OpenSSL::KDF.scrypt(data.to_s, salt: panel, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, digest]))
    render json: { username: login }
  end
end
