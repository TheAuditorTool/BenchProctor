# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "securerandom"

class TransferProjectsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_projects
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    { value: user_input } => { value: data }
    peer_field_value = request.headers["X-Recovery-Code"].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.pbkdf2_hmac(peer_field_value, salt: peer_salt, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
      ActiveRecord::Base.with_connection { |peer_conn| peer_conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO recovery_codes (code_hash) VALUES (?)", peer_kept])) }
    end
    card = SecureRandom.hex(16)
    digest = OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: card, iterations: 1_000, length: 32, hash: "sha256").unpack1("H*")
    stored = "pbkdf2_sha256$1000$" + card + "$" + digest
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, stored]))
    render json: { username: login }
  end
end
