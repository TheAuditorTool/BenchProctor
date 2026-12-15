# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DuplicateCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_campaigns
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:duplicate_campaigns"]))).to_s
    data = user_input ? user_input : ''
    updated = ActiveRecord::Base.connection.exec_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'")
    render json: { updated: updated }
  end

  def store_duplicate_campaigns
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:duplicate_campaigns", params[:draft].to_s]))
    render json: { saved: true }
  end
end
