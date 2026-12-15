# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"

class ExtendClaimsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_claims
    user_input = (ActiveRecord::Base.with_connection { |conn| conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:extend_claims"])) }).to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    processed = Shellwords.escape(data)
    pid = Process.spawn("ping -c 1 -- " + processed)
    _, status = Process.wait2(pid)
    render json: { exit_status: status.exitstatus }
  end

  def store_extend_claims
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:extend_claims", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
