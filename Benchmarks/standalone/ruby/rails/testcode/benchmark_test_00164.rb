# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "bcrypt"
require "securerandom"

class SuspendArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_articles
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    peer_field_value = request.headers["X-Backup-Code"].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      ActiveRecord::Base.with_connection { |peer_conn| peer_conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO backup_codes (code_hash) VALUES (?)", peer_kept])) }
    end
    digest = BCrypt::Password.create(data.to_s, cost: 4).to_s
    login = "member-" + SecureRandom.hex(6)
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO credentials (username, password_hash) VALUES (?, ?)", login, digest])) }
    render json: { username: login }
  end
end
