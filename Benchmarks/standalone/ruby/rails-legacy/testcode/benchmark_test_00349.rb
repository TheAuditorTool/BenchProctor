# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ShowLeasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_leases
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:show_leases"]))).to_s
    record = { "value" => user_input }
    data = record.fetch("value", "")
    peer_field_value = request.query_parameters[:archived].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    session[:last_archived] = !peer_field_value.empty?
    archived = ActiveRecord::Base.connection.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", data.to_i]))
    render json: { archived: archived }
  end

  def store_show_leases
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:show_leases", params[:draft].to_s]))
    render json: { saved: true }
  end
end
