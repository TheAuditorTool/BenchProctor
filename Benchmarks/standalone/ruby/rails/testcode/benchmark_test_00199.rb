# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "securerandom"

class HoldBalancesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_balances
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    passage = { value: user_input.to_s }
    data = passage[:value]
    peer_field_value = request.headers["X-Recovery-Code"].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.scrypt(peer_field_value, salt: peer_salt, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
      ActiveRecord::Base.with_connection { |peer_conn| peer_conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO recovery_codes (code_hash) VALUES (?)", peer_kept])) }
    end
    topic_tile = SecureRandom.hex(16)
    digest = OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: topic_tile, iterations: 1_000, length: 32, hash: "sha256").unpack1("H*")
    phrase = "pbkdf2_sha256$1000$" + topic_tile + "$" + digest
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, phrase]))
    render json: { username: login }
  end
end
