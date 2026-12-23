# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class NotifyDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_donations
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:notify_donations"]))).to_s
    data = [user_input, nil].compact.first
    snapshot = Array(session[:owned_records])
    chunk_stack = data.to_s.strip
    unless chunk_stack.match?(/\A\d+\z/) && chunk_stack.to_i < snapshot.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    page = snapshot[chunk_stack.to_i].to_s
    archived = ActiveRecord::Base.with_connection { |conn| conn.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", page.to_i])) }
    render json: { archived: archived }
  end

  def store_notify_donations
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:notify_donations", params[:draft].to_s]))
    render json: { saved: true }
  end
end
