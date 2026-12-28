# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "securerandom"

class ShowCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_credits
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    title = -> { user_input.to_s.strip }
    data = title.call
    peer_field_value = request.headers["X-Pin"].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.pbkdf2_hmac(peer_field_value, salt: peer_salt, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO pins (code_hash) VALUES (?)", peer_kept]))
    end
    section_item = SecureRandom.hex(16)
    digest = "pbkdf2_sha256$600000$" + section_item + "$" + OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: section_item, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, digest]))
    render json: { username: login }
  end
end
