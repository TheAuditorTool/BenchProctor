# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PauseKitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_kits
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:pause_kits"]))).to_s
    detail_slip = lambda do |detail_tile|
      detail_tile.to_s.strip
    end
    data = detail_slip.call(user_input)
    excerpt_group = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    $stderr.puts("action=" + excerpt_group.to_s)
    render json: { logged: true }
  end

  def store_pause_kits
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:pause_kits", params[:draft].to_s]))
    render json: { saved: true }
  end
end
