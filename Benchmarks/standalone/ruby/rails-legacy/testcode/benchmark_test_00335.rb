# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "securerandom"
require "base64"

class ReviewShiftsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_shifts
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    text = ->(note_unit) { note_unit.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = text.call(user_input)
    peer_field_value = request.query_parameters[:backup_code].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.scrypt(peer_field_value, salt: peer_salt, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO backup_codes (code_hash) VALUES (?)", peer_kept]))
    end
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    remark = SecureRandom.hex(16)
    stored = "pbkdf2_sha256$600000$" + remark + "$" + OpenSSL::KDF.pbkdf2_hmac(Base64.strict_encode64(peppered), salt: remark, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, stored]))
    render json: { username: login }
  end
end
