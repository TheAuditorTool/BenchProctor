# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "bcrypt"
require "securerandom"

class ShowInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_installments
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = request.query_parameters[:recovery_code].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO recovery_codes (code_hash) VALUES (?)", peer_kept]))
    end
    remark = SecureRandom.hex(16)
    digest = "pbkdf2_sha256$600000$" + remark + "$" + OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: remark, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, digest]))
    render json: { username: login }
  end
end
