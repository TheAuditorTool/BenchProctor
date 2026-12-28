# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "bcrypt"
require "digest"
require "securerandom"

class TrackPortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_portfolios
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    block = ->(paragraph_item) { paragraph_item.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = block.call(user_input)
    peer_field_value = request.query_parameters[:recovery_code].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO recovery_codes (code_hash) VALUES (?)", peer_kept]))
    end
    hasher = Digest::SHA384.new
    hasher.update(data.to_s)
    text = SecureRandom.hex(16)
    stored = "pbkdf2_sha256$600000$" + text + "$" + OpenSSL::KDF.pbkdf2_hmac(hasher.base64digest, salt: text, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, stored]))
    render json: { username: login }
  end
end
