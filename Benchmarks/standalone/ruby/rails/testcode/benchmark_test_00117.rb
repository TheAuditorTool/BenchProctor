# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "bcrypt"
require "digest"
require "securerandom"

class RescheduleClinicsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_clinics
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = request.query_parameters[:recovery_code].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      ActiveRecord::Base.with_connection { |peer_conn| peer_conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO recovery_codes (code_hash) VALUES (?)", peer_kept])) }
    end
    memo = SecureRandom.hex(16)
    hasher = Digest::SHA384.new
    hasher.update(memo)
    hasher.update(data.to_s)
    record_tile = memo + ":" + hasher.hexdigest
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, record_tile])) }
    render json: { username: login }
  end
end
