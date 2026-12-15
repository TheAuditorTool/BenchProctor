# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PauseCollectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_collections
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:pause_collections"]))).to_s
    data = "#{user_input}"
    IO.popen(["sh", "-c", "echo " + data], &:read)
    render json: { status: "ok" }
  end

  def store_pause_collections
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:pause_collections", params[:draft].to_s]))
    render json: { saved: true }
  end
end
