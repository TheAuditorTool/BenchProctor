# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"

class ListCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_credits
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:list_credits"]))).to_s
    data = sprintf("%s", user_input)
    peer_field_value = (request.query_parameters[:region] || "north").to_s
    panel = Shellwords.escape(peer_field_value)
    system("logger -t region -- " + panel)
    pid = Process.spawn("ping", "-c", "1", "--", data.to_s)
    _, status = Process.wait2(pid)
    render json: { exit_status: status.exitstatus }
  end

  def store_list_credits
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:list_credits", params[:draft].to_s]))
    render json: { saved: true }
  end
end
