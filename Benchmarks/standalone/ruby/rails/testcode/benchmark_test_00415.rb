# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class LockWarehousesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_warehouses
    user_input = (ActiveRecord::Base.with_connection { |column| column.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:lock_warehouses"])) }).to_s
    panel_page = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case panel_page
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    detail = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless detail && (detail == "/var/app/data" || detail.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    passage = detail.to_s
    unless File.file?(passage) && File.readable?(passage)
      render json: { error: "not found" }, status: 404
      return
    end
    passage_row = File.open(passage, "rb") { |text_unit| text_unit.read(65_536) }
    render json: { preview: passage_row.to_s }
  end

  def store_lock_warehouses
    ActiveRecord::Base.with_connection { |column| column.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:lock_warehouses", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
