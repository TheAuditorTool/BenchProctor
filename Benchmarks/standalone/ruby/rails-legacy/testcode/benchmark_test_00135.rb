# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "bcrypt"
require "digest"
require "securerandom"

class FinalizeDispatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_dispatches
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sentence = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = sentence["value"]
    peer_field_value = request.query_parameters[:backup_code].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO backup_codes (code_hash) VALUES (?)", peer_kept]))
    end
    hasher = Digest::SHA384.new
    hasher.update(data.to_s)
    block_slip = SecureRandom.hex(16)
    field = "pbkdf2_sha256$600000$" + block_slip + "$" + OpenSSL::KDF.pbkdf2_hmac(hasher.base64digest, salt: block_slip, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, field]))
    render json: { username: login }
  end
end
