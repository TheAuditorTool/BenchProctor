# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "bcrypt"
require "base64"
require "securerandom"

class BatchCustomersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_customers
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    heading = lambda do |posting_page|
      posting_page.to_s.strip
    end
    data = heading.call(user_input)
    peer_field_value = request.headers["X-Recovery-Code"].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO recovery_codes (code_hash) VALUES (?)", peer_kept]))
    end
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    block = SecureRandom.hex(16)
    stored = block + ":" + OpenSSL::KDF.scrypt(Base64.strict_encode64(peppered), salt: block, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, stored]))
    render json: { username: login }
  end
end
