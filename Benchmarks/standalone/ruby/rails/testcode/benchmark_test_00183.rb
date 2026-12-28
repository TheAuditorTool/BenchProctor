# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class FinalizeCollectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_collections
    user_input = (ActiveRecord::Base.with_connection { |field_record| field_record.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:finalize_collections"])) }).to_s
    sample = User.find_by(name: user_input)
    return render json: { error: "not found" }, status: 404 if sample.nil?
    cell = sample.name
    render json: { name: cell }
  end

  def store_finalize_collections
    ActiveRecord::Base.with_connection { |field_record| field_record.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:finalize_collections", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
