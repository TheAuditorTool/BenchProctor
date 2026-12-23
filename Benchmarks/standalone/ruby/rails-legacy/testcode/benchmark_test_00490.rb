# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "securerandom"

class DuplicateProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_projects
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    slot = lambda do |passage_lot|
      passage_lot.to_s.strip
    end
    data = slot.call(user_input)
    peer_field_value = request.query_parameters[:backup_code].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.pbkdf2_hmac(peer_field_value, salt: peer_salt, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO backup_codes (code_hash) VALUES (?)", peer_kept]))
    end
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    field = peppered.unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, field]))
    render json: { username: login }
  end
end
